import PartnerAccountProfiles from '../schemas/PartnerAccountProfileSchema';
import mongoose from "mongoose";

class PartnerAccountProfile {
    getPartnerAccountProfileById(id) {
        return PartnerAccountProfiles.findById(id);
    }

    getPartnerAccountProfile(query) {
        return PartnerAccountProfiles.findOne({}, {partnerAccountProfile: {$elemMatch: query}});
    }

    getPartnerAccountProfiles(query,modelName) {
        if( modelName ==='' ) return PartnerAccountProfiles.find({},{_id:1,partnerId:1});

        return PartnerAccountProfiles.find({}, {[modelName]: {$elemMatch: query}});
        // return PartnerAccountProfiles.aggregate([
        //     // { $match: { partnerAccountProfile: {$elemMatch: query} } },
        //     { $project : {
        //             $filter: {
        //                 input: "$partnerAccountProfile",
        //                 as: "partnerAccountProfile",
        //                 cond: query
        //             },
        //         partnerAccountProfile:{firstName : 1 , lastName : 1}
        //     }
        //     }
        // ]);
    }

    createPartnerAccountProfile(data) {
        data._id = new mongoose.Types.ObjectId();
        return PartnerAccountProfiles.updateOne({_id: data.partnerAccountProfileId}, {$push: {[data.document]: data}});
    }

    updatePartnerAccountProfile(id, data) {
        data._id = new mongoose.Types.ObjectId(id);
        return PartnerAccountProfiles.update({}, {$set: {"partnerAccountProfile.$[elem]": data}}, {arrayFilters: [{"elem._id": mongoose.Types.ObjectId(id)}]});
    }

    deletePartnerAccountProfile(id) {
        return PartnerAccountProfiles.update(  { } , {$pull: {partnerAccountProfile: { _id:mongoose.Types.ObjectId(id)  }}}  );
    }
}

export const partnerAccountProfile = new PartnerAccountProfile();
